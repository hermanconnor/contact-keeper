import { CONTACTS_META } from "@/config/seo";
import { ContactManager } from "../components/ContactManager";

const ContactsPage = () => {
  return (
    <>
      <title>{CONTACTS_META.title}</title>
      <meta name="description" content={CONTACTS_META.description} />
      <meta property="og:title" content={CONTACTS_META.title} />
      <meta property="og:description" content={CONTACTS_META.description} />

      <ContactManager />
    </>
  );
};

export default ContactsPage;
