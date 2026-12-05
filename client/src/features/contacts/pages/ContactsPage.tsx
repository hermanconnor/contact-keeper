import { CONTACTS_META } from "@/config/seo";

const ContactsPage = () => {
  return (
    <div>
      <title>{CONTACTS_META.title}</title>
      <meta name="description" content={CONTACTS_META.description} />
      <meta property="og:title" content={CONTACTS_META.title} />
      <meta property="og:description" content={CONTACTS_META.description} />

      <h1>Contacts Page</h1>
    </div>
  );
};
export default ContactsPage;
