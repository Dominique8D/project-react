import useLangTranslation from '../custom-hooks/use-lang-translation';
import PageLayout from '../layout/page-layout';
import CustomThemeTool from '../components/site-tools/custom-theme-tool';
import CustomIconTool from '../components/site-tools/custom-icon-tool';
import styles from './site-tools.module.css';

const SiteToolsPage = () => {
  const { t } = useLangTranslation('siteTools');

  return (
    <PageLayout>
      <section className={styles.tools}>
        <h1>{t('siteToolsTitle')}</h1>
        <div className={styles.toolList}>
          <CustomThemeTool />
          <CustomIconTool />
        </div>
      </section>
    </PageLayout>
  );
};

export default SiteToolsPage;
