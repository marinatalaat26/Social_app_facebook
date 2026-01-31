
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Spinner,
} from "@heroui/react";
import { useContext, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { authContext } from "../../context/AuthContext";
import {
  deleteComment,
  getPostComments,
  updateComment,
} from "../../services/commentServices";

export default function CardFooter({ comment, postUserId, postId, setPostComments }) {
  const { userData } = useContext(authContext);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newContent, setNewContent] = useState(comment?.content);

  const updateUserComment = async () => {
    if (!newContent.trim()) return;
    setIsLoading(true);
    try {
      await updateComment(comment._id, newContent);
      await fetchComments();
      setIsEditing(false);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteUserComment = async (commentId) => {
    setIsLoading(true);
    try {
      await deleteComment(commentId);
      await fetchComments();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const { data } = await getPostComments(postId);
      setPostComments(data.comments);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-4">
      <div className="flex items-start gap-3">
        {/* USER AVATAR */}
        <img
          src={
            comment?.commentCreator?.photo?.includes("/undefined")
              ? "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
              : comment?.commentCreator?.photo
          }
          alt={comment?.commentCreator?.name}
          className="w-10 h-10 rounded-full object-cover"
        />

        {/* COMMENT CONTENT */}
        <div className="grow bg-gray-50 dark:bg-gray-700 rounded-2xl px-4 py-3">
          <h4 className="font-semibold text-sm text-gray-900 dark:text-white">
            {comment?.commentCreator?.name}
          </h4>

          {isEditing ? (
            <div className="mt-1">
              <textarea
                className="w-full border p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
              />

              <div className="flex gap-2 mt-2">
                <button
                  className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                  onClick={updateUserComment}
                >
                  Update
                </button>
                <button
                  className="px-3 py-1 bg-gray-300 dark:bg-gray-600 rounded hover:bg-gray-400 dark:hover:bg-gray-500 transition"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-700 dark:text-gray-200 mt-1">
              {comment?.content}
            </p>
          )}
        </div>

        {/* DROPDOWN / LOADING */}
        {isLoading ? (
          <Spinner />
        ) : (
          <>
            {userData._id === postUserId &&
              userData._id === comment?.commentCreator?._id && (
                <Dropdown placement="bottom-end">
                  <DropdownTrigger className="cursor-pointer">
                    <BsThreeDotsVertical className="w-5 h-5 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition" />
                  </DropdownTrigger>
                  <DropdownMenu variant="flat" aria-label="Comment Actions">
                    <DropdownItem key="edit" onClick={() => setIsEditing(true)}>
                      Edit
                    </DropdownItem>
                    <DropdownItem
                      key="delete"
                      color="danger"
                      onClick={() => deleteUserComment(comment._id)}
                    >
                      Delete
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              )}
          </>
        )}
      </div>
    </div>
  );
}
