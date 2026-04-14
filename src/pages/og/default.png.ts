import { OGImageRoute } from 'astro-og-canvas';

const pages = {
  default: {
    title: 'Wilber Perla',
    description: 'I build the dashboards leadership actually reads.',
  },
};

export const { getStaticPaths, GET } = OGImageRoute({
  param: 'route',
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    bgGradient: [
      [250, 250, 249],
      [235, 230, 220],
    ],
    border: { color: [229, 229, 229], width: 2 },
    padding: 80,
    font: {
      title: { families: ['Georgia'], weight: 'SemiBold', color: [10, 10, 10] },
      description: { families: ['Helvetica'], color: [82, 82, 82] },
    },
  }),
});
