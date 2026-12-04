import { Brand } from "./Brand";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200/80 bg-white px-5 py-7 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Brand />

        <p className="text-xs text-slate-500">
          A little more connected, every day.
        </p>
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Contact Keeper
        </p>
      </div>
    </footer>
  );
};

export default Footer;
