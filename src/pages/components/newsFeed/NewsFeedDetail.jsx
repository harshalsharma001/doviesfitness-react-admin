import { useParams } from "react-router-dom";

const NewsFeedDetail = () => {
  const { id } = useParams();

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">News Feed Detail</h1>
      <p className="mt-2">NewsFeedId : {id}</p>
    </div>
  );
};

export default NewsFeedDetail;
