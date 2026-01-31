import { Button } from "@heroui/react";
import { useState } from "react";
import { AiOutlineHeart } from "react-icons/ai";
import { BiCamera, BiMessageRounded, BiShareAlt } from "react-icons/bi";
import { BsEmojiSmile, BsSend } from "react-icons/bs";
import { Link } from "react-router-dom";
import { createComment } from "../../services/commentServices";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";

export default function CardBody({
  id,
  body,
  image,
  commentsLength,
  isPostDetails,
  setPostComments,
}) {
  const [commentMsg, setCommentMsg] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: createComment,
    onSuccess: (data) => {
      setPostComments(data?.data.comments);
      setCommentMsg("");
      toast.success("Comment added successfully");
    },
    onError: (error) => {
      console.log(error);
      toast.error("Error adding comment");
    },
  });

  return (
    <>
      {/* POST BODY */}
      <div className="px-4 py-3">
        <p className="text-gray-800 dark:text-gray-200">{body}</p>
      </div>

      {/* POST IMAGE */}
      <div className="w-full">
        <img
          src={
            image ||
            "https://media.istockphoto.com/id/1980276924/vector/no-photo-thumbnail-graphic-element-no-found-or-available-image-in-the-gallery-or-album-flat.jpg?s=612x612&w=0&k=20&c=ZBE3NqfzIeHGDPkyvulUw14SaWfDj2rZtyiKv3toItk="
          }
          alt="Post content"
          className={`w-full object-cover rounded-lg ${
            isPostDetails ? "" : "h-80"
          }`}
        />
      </div>

      {/* ACTIONS */}
      <div className="flex items-center gap-6 px-4 py-3 border-b border-gray-100 dark:border-gray-700">
        {/* Like */}
        <button className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-red-500 transition-colors">
          <AiOutlineHeart className="w-6 h-6" />
          <span className="font-medium">1200</span>
        </button>

        {/* Comments */}
        <Link
          to={`/post-details/${id}`}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors"
        >
          <BiMessageRounded className="w-6 h-6" />
          <span className="font-medium">{commentsLength}</span>
        </Link>

        {/* Share */}
        <button className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-green-500 transition-colors">
          <BiShareAlt className="w-6 h-6" />
          <span className="font-medium">17</span>
        </button>
      </div>

      {/* COMMENT INPUT */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-100 dark:border-gray-700">
        <input
          type="text"
          value={commentMsg}
          onChange={(e) => setCommentMsg(e.target.value)}
          placeholder="Write your comment..."
          className="flex-1 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        <Button
          size="sm"
          radius="full"
          variant="shadow"
          color="primary"
          className="disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer"
          isLoading={isPending}
          disabled={!commentMsg}
          onPress={() =>
            mutate({
              content: commentMsg,
              post: id,
            })
          }
        >
          <BsSend />
        </Button>

        <button className="text-gray-400 dark:text-gray-300 hover:text-gray-600 transition">
          <BiCamera className="w-5 h-5" />
        </button>
        <button className="text-gray-400 dark:text-gray-300 hover:text-gray-600 transition">
          <BsEmojiSmile className="w-5 h-5" />
        </button>
      </div>
    </>
  );
}
