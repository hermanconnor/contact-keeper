import { ACCOUNT_META } from "@/config/seo";

const AccountPage = () => {
  return (
    <>
      <title>{ACCOUNT_META.title}</title>
      <meta name="description" content={ACCOUNT_META.description} />
      <meta property="og:title" content={ACCOUNT_META.title} />
      <meta property="og:description" content={ACCOUNT_META.description} />
    </>
  );
};

export default AccountPage;
