const pagesBasePath = process.env.NEXT_PUBLIC_BASE_PATH;

export default pagesBasePath ? {
  basePath: pagesBasePath,
  output: 'export',
} : {};
