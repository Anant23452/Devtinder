const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-base-300 text-base-content p-4 fixed bottom-0">
      <aside>
        <p>
          Copyright © {currentYear} - All right reserved by
          DevTinder
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
