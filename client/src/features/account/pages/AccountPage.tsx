import { ACCOUNT_META } from "@/config/seo";
import { AccountSettings } from "../components/AccountSettings";

const AccountPage = () => {
  return (
    <>
      <title>{ACCOUNT_META.title}</title>
      <meta name="description" content={ACCOUNT_META.description} />
      <meta property="og:title" content={ACCOUNT_META.title} />
      <meta property="og:description" content={ACCOUNT_META.description} />

      <AccountSettings />
    </>
  );
};

export default AccountPage;
