import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/**
 * Footer 双语映射——Docusaurus 3.10 的 Footer/LinkItem 与 MultiColumn
 * 直接输出 config 原始字符串（无 Trans），footer 链接不可翻译。
 * 这里按 currentLocale 查表替换。
 */
const MAP = {
  文档: {en: 'Documentation'},
  'EVO 战绩记录器': {en: 'EVO Tracker'},
  'EVO CUP 社区': {en: 'EVO CUP Community'},
};

export function useFooterT() {
  const {i18n} = useDocusaurusContext();
  return (s) =>
    i18n.currentLocale === 'en' && MAP[s] ? MAP[s].en : s;
}