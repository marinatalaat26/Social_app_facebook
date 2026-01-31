import CardHeader from "../PostCard/CardHeader";
import CardBody from "../PostCard/CardBody";
import CardFooter from "../PostCard/CardFooter";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Post({ post }) {
  const [postComments, setPostComments] = useState(post.comments || []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto bg-white dark:bg-gray-800 
                 rounded-2xl shadow-md 
                 border border-gray-200 dark:border-gray-700 
                 mb-6 overflow-hidden"
    >
      {/* HEADER */}
      <CardHeader
        post={post}
        postUserId={post.user._id}
        photo={post.user.photo}
        name={post.user.name}
        createdAt={post.createdAt}
      />

      {/* BODY */}
      <CardBody
        id={post._id}
        body={post.body}
        image={post.image}
        commentsLength={postComments.length}
        setPostComments={setPostComments}
      />

      {/* LAST COMMENT */}
      {postComments.length > 0 && (
        <CardFooter
          postId={post._id}
          postUserId={post.user._id}
          comment={postComments[0]}
          setPostComments={setPostComments}
        />
      )}
    </motion.div>
  );
}
