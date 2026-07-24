import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import DropdownNavbarItem from '@theme/NavbarItem/DropdownNavbarItem';

// `to` links are locale-aware: each locale build carries its own baseUrl,
// so /pages/privacy resolves to /de/pages/privacy in the German build, etc.
const legalLinks = {
  en: {
    label: 'Legal',
    items: [
      {label: 'Privacy Policy', to: '/pages/privacy'},
      {label: 'Legal Notice', to: '/pages/legal'},
      {label: 'Licenses', to: '/pages/licenses'},
    ],
  },
  'pt-BR': {
    label: 'Informações legais',
    items: [
      {label: 'Política de Privacidade', to: '/pages/privacy'},
      {label: 'Aviso Legal', to: '/pages/legal'},
      {label: 'Licenças', to: '/pages/licenses'},
    ],
  },
  de: {
    label: 'Rechtliches',
    items: [
      {label: 'Datenschutz', to: '/pages/privacy'},
      {label: 'Impressum', to: '/pages/legal'},
      {label: 'Lizenzen', to: '/pages/licenses'},
    ],
  },
};

export default function LocaleLegalDropdown({mobile, ...props}) {
  const {i18n} = useDocusaurusContext();
  const links = legalLinks[i18n.currentLocale] ?? legalLinks.en;

  return (
    <DropdownNavbarItem
      {...props}
      mobile={mobile}
      label={links.label}
      items={links.items}
    />
  );
}
