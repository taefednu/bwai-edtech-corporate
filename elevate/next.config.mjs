import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

export default withNextIntl({
  transpilePackages: ["@21st-sdk/react", "@21st-sdk/nextjs"],
});
