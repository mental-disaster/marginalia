import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  markdown: {
    processor: satteri({
      mdastPlugins: [
        {
          // velog renders a single newline as <br>; the migrated posts rely on it
          name: 'breaks',
          text(node, ctx) {
            if (node.value.includes('\n'))
              ctx.replaceNode(
                node,
                node.value
                  .split('\n')
                  .flatMap((value) => [{ type: 'break' }, { type: 'text', value }])
                  .slice(1),
              );
          },
        },
      ],
    }),
  },
});
