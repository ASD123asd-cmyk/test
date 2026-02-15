import ffmpeg from 'fluent-ffmpeg';
import * as fs from 'fs';
import * as path from 'path';
import * as https from 'https';
import * as http from 'http';
import { execSync } from 'child_process';

interface MontageScene {
  scene_number: number;
  media_url: string;
  media_type: 'video' | 'image';
  duration: number;
}

interface VideoGenerationOptions {
  scenes: MontageScene[];
  audioUrl?: string;
  transition: 'none' | 'fade' | 'dissolve' | 'wipe' | 'slide';
  width: number;
  height: number;
  quality?: 'low' | 'medium' | 'high';
  maxDuration?: number;
}

const TEMP_DIR = path.join(process.cwd(), 'public', 'temp');
const OUTPUT_DIR = path.join(process.cwd(), 'public', 'videos');
const PUBLIC_DIR = path.join(process.cwd(), 'public');

function safePath(basePath: string, relativePath: string): string {
  const normalizedPath = path.normalize(relativePath).replace(/^(\.\.(\/|\\|$))+/, '');
  const fullPath = path.join(basePath, normalizedPath);
  if (!fullPath.startsWith(basePath)) {
    throw new Error('Invalid path: path traversal detected');
  }
  return fullPath;
}

function ensureDirectories() {
  if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR, { recursive: true });
  }
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
}

async function downloadFile(url: string, destPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(destPath);
    
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          downloadFile(redirectUrl, destPath).then(resolve).catch(reject);
          return;
        }
      }
      
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });
  });
}

function getTransitionFilter(transition: string, sceneDuration: number, transitionDuration: number = 0.5): string {
  if (sceneDuration <= transitionDuration * 2) {
    return '';
  }
  const fadeOutStart = sceneDuration - transitionDuration;
  switch (transition) {
    case 'fade':
      return `fade=t=in:st=0:d=${transitionDuration},fade=t=out:st=${fadeOutStart}:d=${transitionDuration}`;
    case 'dissolve':
      return `fade=t=in:st=0:d=${transitionDuration}`;
    case 'wipe':
      return `fade=t=in:st=0:d=${transitionDuration}`;
    case 'slide':
      return `fade=t=in:st=0:d=${transitionDuration}`;
    default:
      return '';
  }
}

export async function generateVideo(options: VideoGenerationOptions): Promise<string> {
  const { scenes, audioUrl, transition, width, height, quality = 'medium', maxDuration } = options;
  
  console.log('generateVideo called with:', { width, height, audioUrl: audioUrl || 'NO AUDIO', sceneCount: scenes.length, quality, maxDuration });
  
  ensureDirectories();
  
  const timestamp = Date.now();
  const outputFilename = `video_${timestamp}.mp4`;
  const outputPath = path.join(OUTPUT_DIR, outputFilename);
  const concatFilePath = path.join(TEMP_DIR, `concat_${timestamp}.txt`);
  
  const tempFiles: string[] = [];
  const processedClips: string[] = [];
  
  // Determine quality settings for faster processing
  const qualitySettings = {
    'low': { preset: 'ultrafast', scale: 0.5, fps: 24, crf: 28 },
    'medium': { preset: 'fast', scale: 1, fps: 30, crf: 23 },
    'high': { preset: 'medium', scale: 1, fps: 30, crf: 18 }
  };
  
  const settings = qualitySettings[quality];
  
  try {
    // Calculate actual duration per scene based on max duration
    let sceneDuration = Math.max(1, 5); // Default 5 seconds per scene
    const totalScenes = scenes.length;
    
    if (maxDuration && totalScenes > 0) {
      sceneDuration = Math.max(1, Math.floor(maxDuration / totalScenes));
    }
    
    for (let i = 0; i < scenes.length; i++) {
      const scene = scenes[i];
      let inputPath: string;
      
      if (scene.media_url.startsWith('http')) {
        const ext = scene.media_type === 'video' ? '.mp4' : '.jpg';
        inputPath = path.join(TEMP_DIR, `scene_${timestamp}_${i}${ext}`);
        await downloadFile(scene.media_url, inputPath);
        tempFiles.push(inputPath);
      } else {
        inputPath = safePath(PUBLIC_DIR, scene.media_url);
      }
      
      const processedPath = path.join(TEMP_DIR, `processed_${timestamp}_${i}.mp4`);
      tempFiles.push(processedPath);
      processedClips.push(processedPath);
      
      const actualDuration = scene.duration || sceneDuration;
      
      await new Promise<void>((resolve, reject) => {
        const command = ffmpeg(inputPath);
        
        const filterParts: string[] = [];
        
        if (scene.media_type === 'image') {
          filterParts.push(`loop=loop=-1:size=1:start=0`);
          filterParts.push(`fps=${settings.fps}`);
          filterParts.push(`trim=duration=${actualDuration}`);
          filterParts.push(`setpts=PTS-STARTPTS`);
        }
        
        // Scale for quality/performance
        const scaledWidth = Math.round(width * settings.scale);
        const scaledHeight = Math.round(height * settings.scale);
        
        filterParts.push(`scale=${scaledWidth}:${scaledHeight}:force_original_aspect_ratio=decrease`);
        filterParts.push(`pad=${scaledWidth}:${scaledHeight}:(ow-iw)/2:(oh-ih)/2:black`);
        
        if (scene.media_type !== 'image') {
          filterParts.push(`fps=${settings.fps}`);
        }
        
        const transitionFilter = getTransitionFilter(transition, actualDuration);
        if (transitionFilter) {
          filterParts.push(transitionFilter);
        }
        
        const outputOptions = [
          '-c:v', 'libx264',
          '-preset', settings.preset,
          '-crf', settings.crf.toString(),
          '-pix_fmt', 'yuv420p',
          '-r', settings.fps.toString(),
          '-an'
        ];
        
        if (scene.media_type !== 'image') {
          outputOptions.push('-t', actualDuration.toString());
        }
        
        command
          .videoFilters(filterParts.join(','))
          .outputOptions(outputOptions)
          .output(processedPath)
          .on('end', () => {
            console.log(`Processed scene ${i + 1}/${scenes.length}`);
            resolve();
          })
          .on('error', (err, stdout, stderr) => {
            console.error('FFmpeg stderr:', stderr);
            reject(err);
          })
          .run();
      });
    }
    
    const concatContent = processedClips.map(p => `file '${p.replace(/'/g, "'\\''")}'`).join('\n');
    fs.writeFileSync(concatFilePath, concatContent);
    tempFiles.push(concatFilePath);
    
    const concatenatedPath = path.join(TEMP_DIR, `concatenated_${timestamp}.mp4`);
    tempFiles.push(concatenatedPath);
    
    await new Promise<void>((resolve, reject) => {
      ffmpeg()
        .input(concatFilePath)
        .inputOptions(['-f', 'concat', '-safe', '0'])
        .outputOptions([
          '-c:v', 'libx264',
          '-preset', settings.preset,
          '-crf', settings.crf.toString(),
          '-pix_fmt', 'yuv420p',
          '-r', settings.fps.toString(),
          '-an'
        ])
        .output(concatenatedPath)
        .on('end', () => resolve())
        .on('error', (err, stdout, stderr) => {
          console.error('FFmpeg concat stderr:', stderr);
          reject(err);
        })
        .run();
    });
    
    if (audioUrl) {
      let audioPath: string;
      
      if (audioUrl.startsWith('http')) {
        audioPath = path.join(TEMP_DIR, `audio_${timestamp}.mp3`);
        await downloadFile(audioUrl, audioPath);
        tempFiles.push(audioPath);
      } else {
        audioPath = safePath(PUBLIC_DIR, audioUrl);
      }
      
      await new Promise<void>((resolve, reject) => {
        ffmpeg()
          .input(concatenatedPath)
          .input(audioPath)
          .outputOptions([
            '-c:v', 'copy',
            '-c:a', 'aac',
            '-shortest',
            '-map', '0:v:0',
            '-map', '1:a:0'
          ])
          .output(outputPath)
          .on('end', () => resolve())
          .on('error', (err) => reject(err))
          .run();
      });
    } else {
      fs.copyFileSync(concatenatedPath, outputPath);
    }
    
    // Clean up temp files
    for (const tempFile of tempFiles) {
      try {
        if (fs.existsSync(tempFile)) {
          fs.unlinkSync(tempFile);
        }
      } catch (e) {
        console.error(`Failed to delete temp file: ${tempFile}`);
      }
    }
    
    return `/videos/${outputFilename}`;
  } catch (error) {
    // Clean up on error
    for (const tempFile of tempFiles) {
      try {
        if (fs.existsSync(tempFile)) {
          fs.unlinkSync(tempFile);
        }
      } catch (e) {
        console.error(`Failed to delete temp file: ${tempFile}`);
      }
    }
    throw error;
  }
}

export function getVideoProgress(): number {
  return 0;
}
// Caption settings interface
interface CaptionSettings {
  enabled: boolean;
  color: string; // Hex color
  position: 'top' | 'center' | 'bottom';
  fontSize?: number;
  fontFamily?: string;
  opacity?: number;
  shadowEnabled?: boolean;
  shadowColor?: string;
  shadowBlur?: number;
  shadowDistance?: number;
}

interface Caption {
  text: string;
  start_time: number;
  end_time: number;
}

/**
 * Applies captions to video using ImageMagick and FFmpeg
 */
export async function applyCaptionsToVideo(
  videoPath: string,
  captions: Caption[],
  settings: CaptionSettings,
  outputPath: string
): Promise<string> {
  try {
    if (!settings.enabled || !captions || captions.length === 0) {
      // If captions disabled, just copy the video
      fs.copyFileSync(videoPath, outputPath);
      return outputPath;
    }

    // Create an SRT subtitle file from captions
    const srtContent = captions
      .map((cap, idx) => {
        const startTime = secondsToSRTTime(cap.start_time);
        const endTime = secondsToSRTTime(cap.end_time);
        return `${idx + 1}\n${startTime} --> ${endTime}\n${cap.text}\n`;
      })
      .join('\n');

    const tempDir = path.join(process.cwd(), 'public', 'temp');
    const srtPath = path.join(tempDir, `captions_${Date.now()}.srt`);
    fs.writeFileSync(srtPath, srtContent);

    // Use FFmpeg with subtitle filter
    const fontPath = getFontPath(settings.fontFamily);
    const fontSizeStr = settings.fontSize || 24;
    const colorHex = settings.color.replace('#', '');
    const alphaValue = Math.round((settings.opacity || 100) / 100 * 255);
    const fontColor = `${colorHex}${alphaValue.toString(16).padStart(2, '0')}`;

    // Position mapping
    const positionMap: Record<string, string> = {
      top: '(w-text_w)/2:20',
      center: '(w-text_w)/2:(h-text_h)/2',
      bottom: '(w-text_w)/2:h-text_h-20'
    };

    const position = positionMap[settings.position] || positionMap.bottom;

    // Build subtitle filter string
    let subtitleFilter = `subtitles=${srtPath}:force_style='FontName=${settings.fontFamily || 'Arial'},FontSize=${fontSizeStr},PrimaryColour=\\&H${fontColor}\\&'`;

    // Add shadow if enabled
    if (settings.shadowEnabled) {
      const shadowColor = settings.shadowColor || '#000000';
      const shadowHex = shadowColor.replace('#', '');
      const shadowAlpha = Math.round(((settings.shadowBlur || 4) / 20) * 255);
      subtitleFilter += `,drawtext=text='':fontfile=${fontPath}:fontsize=${fontSizeStr}:fontcolor=${shadowHex}@${shadowAlpha}:x=${position}:y=${position}`;
    }

    return new Promise((resolve, reject) => {
      ffmpeg(videoPath)
        .videoFilter(subtitleFilter)
        .output(outputPath)
        .on('error', (err) => {
          fs.unlink(srtPath, () => {});
          reject(err);
        })
        .on('end', () => {
          fs.unlink(srtPath, () => {});
          resolve(outputPath);
        })
        .run();
    });
  } catch (error) {
    console.error('Error applying captions:', error);
    throw error;
  }
}

/**
 * Convert seconds to SRT timestamp format (HH:MM:SS,mmm)
 */
function secondsToSRTTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const millis = Math.floor((seconds % 1) * 1000);

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(millis).padStart(3, '0')}`;
}

/**
 * Get system font path (works on Linux, macOS, Windows)
 */
function getFontPath(fontFamily?: string): string {
  const fontName = fontFamily || 'Arial';

  // Try common font locations
  const fontPaths = [
    `/usr/share/fonts/truetype/dejavu/${fontName}.ttf`,
    `/System/Library/Fonts/${fontName}.ttf`,
    `C:\\Windows\\Fonts\\${fontName}.ttf`,
    `/usr/share/fonts/truetype/liberation/${fontName}.ttf`,
    `/usr/share/fonts/opentype/dejavu/${fontName.toLowerCase()}.otf`,
  ];

  for (const fontPath of fontPaths) {
    if (fs.existsSync(fontPath)) {
      return fontPath;
    }
  }

  // Fallback to a default font
  return '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';
}

/**
 * Apply captions using ImageMagick (alternative method for still images)
 */
export async function applyCapionsWithImageMagick(
  imagePath: string,
  caption: string,
  settings: CaptionSettings,
  outputPath: string
): Promise<string> {
  try {
    const fontPath = getFontPath(settings.fontFamily);
    const fontSize = settings.fontSize || 24;
    const color = settings.color || '#FFFFFF';
    const position = settings.position || 'bottom';

    // ImageMagick command
    const cmd = `convert "${imagePath}" \
      -font "${fontPath}" \
      -pointsize ${fontSize} \
      -fill "${color}" \
      -gravity ${position.toUpperCase()} \
      -annotate +0+20 "${caption}" \
      "${outputPath}"`;

    execSync(cmd);
    return outputPath;
  } catch (error) {
    console.error('Error applying captions with ImageMagick:', error);
    throw error;
  }
}