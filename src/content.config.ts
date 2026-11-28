import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const markdown = (folder: string) =>
  glob({ pattern: '**/*.md', base: `./src/content/${folder}` });

const desa = defineCollection({
  loader: markdown('desa'),
  schema: z.object({
    nama: z.string(),
    status: z.enum(['Desa', 'Kelurahan']).default('Desa'),
    kepala: z.string().optional(),
    keterangan: z.string().optional(),
  }),
});

const wisata = defineCollection({
  loader: markdown('wisata'),
  schema: z.object({
    judul: z.string(),
    desa: z.string(),
    ketinggian: z.string().optional(),
    akses: z.string().optional(),
    foto: z.string().optional(),
    urutan: z.number().default(100),
    tampil: z.boolean().default(true),
  }),
});

const potensi = defineCollection({
  loader: markdown('potensi'),
  schema: z.object({
    judul: z.string(),
    foto: z.string().optional(),
    urutan: z.number().default(100),
  }),
});

const budaya = defineCollection({
  loader: markdown('budaya'),
  schema: z.object({
    judul: z.string(),
    foto: z.string().optional(),
    urutan: z.number().default(100),
  }),
});

const layanan = defineCollection({
  loader: markdown('layanan'),
  schema: z.object({
    judul: z.string(),
    lokasi: z.string().optional(),
    jam: z.string().optional(),
    urutan: z.number().default(100),
  }),
});

const berita = defineCollection({
  loader: markdown('berita'),
  schema: z.object({
    judul: z.string(),
    tanggal: z.coerce.date(),
    jenis: z.enum(['Berita', 'Pengumuman']).default('Berita'),
    ringkasan: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { desa, wisata, potensi, budaya, layanan, berita };
