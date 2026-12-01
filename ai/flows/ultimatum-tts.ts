'use server';
/**
 * @fileOverview Ultimatum Text-to-Speech (TTS) Flow.
 * Converts AI synthesized answers into high-quality WAV audio.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const TTSInputSchema = z.object({
  text: z.string().describe('The text to convert to speech.'),
});

const TTSOutputSchema = z.object({
  audioUri: z.string().describe('The audio data as a base64-encoded data URI.'),
});

export async function ultimatumTextToSpeech(input: z.infer<typeof TTSInputSchema>): Promise<z.infer<typeof TTSOutputSchema>> {
  const { media } = await ai.generate({
    model: 'googleai/gemini-2.5-flash-preview-tts' as any,
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Algenib' },
        },
      },
    },
    prompt: input.text,
  });

  if (!media || !media.url) {
    throw new Error('Integration Platform: TTS handshake failed - no media returned.');
  }

  const audioBuffer = Buffer.from(
    media.url.substring(media.url.indexOf(',') + 1),
    'base64'
  );

  return {
    audioUri: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
  };
}
