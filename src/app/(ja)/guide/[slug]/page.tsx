import { guide, guideParams } from '@/screens/pages';

export const dynamicParams = false;
export const generateStaticParams = guideParams;
export const generateMetadata = guide.generateMetadata;
export default guide.Page;
