
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  useDisclosure,
} from "@heroui/react";
import React, { useContext } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { authContext } from "../../context/AuthContext";
import CreatePostModal from "../CreatePost/CreatePostModal";
import { deletePost } from "../../services/postServices";

export default function CardHeader({
  photo,
  name,
  createdAt,
  postUserId,
  getAllPosts,
  post,
}) {
  const { userData } = useContext(authContext);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const deleteUserPost = async () => {
    try {
      if (!post?._id) return;

      await deletePost(post._id);
      getAllPosts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between p-4">
        {/* USER INFO */}
        <div className="flex items-center gap-3">
          <img
            src={photo}
            alt={name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(createdAt).toLocaleString("en-US", {
                dateStyle: "long",
                timeStyle: "short",
              })}
            </p>
          </div>
        </div>

        {/* DROPDOWN */}
        {userData._id === postUserId && (
          <Dropdown placement="bottom-end">
            <DropdownTrigger className="cursor-pointer">
              <BsThreeDotsVertical className="w-5 h-5 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition" />
            </DropdownTrigger>

            <DropdownMenu variant="flat" aria-label="Post Actions">
              <DropdownItem onPress={onOpen} key="edit">
                Edit
              </DropdownItem>

              <DropdownItem
                key="delete"
                color="danger"
                onPress={deleteUserPost}
              >
                Delete
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
      </div>

      {/* EDIT MODAL */}
      <CreatePostModal
        post={post}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      />
    </>
  );
}
