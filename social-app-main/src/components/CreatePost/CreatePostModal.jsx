import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  Button,
  Divider,
  Textarea,
  Input,
} from "@heroui/react";
import { useContext, useRef, useState, useEffect } from "react";
import { IoMdPhotos } from "react-icons/io";
import { createPost, updatePost } from "../../services/postServices";
import { authContext } from "../../context/AuthContext";
import { useQueryClient } from "@tanstack/react-query";

export default function CreatePostModal({ post, isOpen, onOpenChange }) {
  const { userData } = useContext(authContext);
  const queryClient = useQueryClient();

  const [selectedPhoto, setSelectedPhoto] = useState(post?.image || "");
  const [formDataFile, setFormDataFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fileInput = useRef(null);
  const statusMsg = useRef(null);

  useEffect(() => {
    if (post) {
      setSelectedPhoto(post.image || "");
    }
  }, [post]);

  const openFileInput = () => {
    fileInput.current.click();
  };

  const getFile = () => {
    const file = fileInput.current.files[0];
    if (!file) return;

    setFormDataFile(file);
    setSelectedPhoto(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("body", statusMsg.current.value || " ");

    if (formDataFile) {
      formData.append("image", formDataFile);
    }

    setIsLoading(true);
    try {
      if (post) {
        await updatePost(post._id, formData);
      } else {
        await createPost(formData);
      }

      queryClient.invalidateQueries({
        queryKey: ["getPosts"],
      });

      onOpenChange(false);
      setSelectedPhoto("");
      setFormDataFile(null);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      placement="top-center"
      onOpenChange={() => {
        onOpenChange(false);
        if (!post) setSelectedPhoto("");
      }}
    >
      <ModalContent className="rounded-2xl dark:bg-gray-800">
        {(onClose) => (
          <>
            {/* HEADER */}
            <ModalHeader className="text-center font-bold text-lg dark:text-white">
              {post ? "Update Post" : "Create Post"}
            </ModalHeader>

            <Divider />

            {/* BODY */}
            <ModalBody className="p-4 space-y-4">
              {/* USER */}
              <div className="flex items-center gap-3">
                <img
                  src={userData?.photo}
                  alt="user"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-semibold dark:text-white">
                  {userData?.name}
                </span>
              </div>

              {/* TEXT */}
              <Textarea
                ref={statusMsg}
                defaultValue={post?.body || ""}
                placeholder={`What's on your mind, ${userData?.name}?`}
                minRows={4}
                className="text-lg"
              />

              {/* IMAGE PREVIEW */}
              {selectedPhoto && (
                <div className="relative">
                  <img
                    src={selectedPhoto}
                    alt="preview"
                    className="rounded-xl max-h-80 w-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedPhoto("")}
                    className="absolute top-2 right-2 bg-black/60 
                               text-white rounded-full px-2 py-1 text-sm"
                  >
                    ✕
                  </button>
                </div>
              )}
            </ModalBody>

            <Divider />

            {/* ADD TO POST */}
            <div className="p-4 flex items-center justify-between">
              <span className="font-semibold dark:text-white">
                Add to your post
              </span>

              <IoMdPhotos
                onClick={openFileInput}
                className="text-green-500 text-2xl cursor-pointer 
                           hover:scale-110 transition"
              />

              <Input
                ref={fileInput}
                type="file"
                className="hidden"
                onChange={getFile}
              />
            </div>

            <Divider />

            {/* ACTION BUTTON */}
            <Button
              color="primary"
              className="m-4 rounded-xl"
              onPress={handleSubmit}
              isLoading={isLoading}
            >
              {post ? "Update Post" : "Create Post"}
            </Button>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
