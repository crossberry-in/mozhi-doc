import DocArticle from '../components/doc-article';
import ActivityFeed from '../components/activity-feed';
import { getDocs } from '../lib/docs.mjs';

export default function Home() {
  const docs = getDocs();
  return (
    <>
      <DocArticle doc={docs[0]} next={docs[1]} />
      <ActivityFeed />
    </>
  );
}
