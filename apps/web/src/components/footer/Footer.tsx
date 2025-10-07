import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation('common', {
      keyPrefix: 'Footer',
  });
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs md:text-xl text-white/70">
         {t('rights')}
      </div>
    </footer>

  )
}

export default Footer