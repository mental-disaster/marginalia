import { readdir, readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sections } from '../../../sections';

export async function getStaticPaths() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const paths = await Promise.all(
    posts.map(async (post) => {
      const dir = post.filePath!.replace(/index\.md$/, '');
      // Markdown images go through Astro's pipeline; only raw <img> tags need the file at the post's URL
      return (await readdir(dir))
        .filter((file) => post.body!.includes(`src="${file}"`))
        .map((image) => ({
          params: { section: sections[post.data.category].slug, slug: post.id, image },
          props: { file: dir + image },
        }));
    }),
  );
  return paths.flat();
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await readFile(props.file), {
    // the dev server sends no type, and browsers refuse to render an untyped SVG in <img>
    headers: props.file.endsWith('.svg') ? { 'content-type': 'image/svg+xml' } : {},
  });
