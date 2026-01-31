import {
  Card,
  CardFooter,
  Divider,
  Input,
  Skeleton,
  useDisclosure,
} from "@heroui/react";
import { HiVideoCamera } from "react-icons/hi2";
import { IoMdPhotos } from "react-icons/io";
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import { FaFaceSmile } from "react-icons/fa6";
import CreatePostModal from "./CreatePostModal";
import { useContext } from "react";
import { authContext } from "../../context/AuthContext";

export default function CreatePost({ getAllPosts }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { userData, isLoading } = useContext(authContext);

  return (
    <>
      <Card className="rounded-2xl shadow-md dark:bg-gray-800">
        {/* TOP */}
        {isLoading ? (
          <div className="flex items-center gap-3 p-5">
            <Skeleton className="rounded-full w-10 h-10" />
            <Skeleton className="h-4 w-full rounded-lg" />
          </div>
        ) : (
          <div className="p-5 flex items-center gap-3">
            <img
              src={userData?.photo}
              alt="profile"
              className="w-10 h-10 rounded-full object-cover"
            />

            <Input
              isReadOnly
              onClick={onOpen}
              placeholder={`What's on your mind, ${userData?.name}?`}
              className="cursor-pointer"
              variant="flat"
              radius="full"
            />
          </div>
        )}

        <Divider />

        {/* FOOTER */}
        <CardFooter className="py-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            <ActionItem
              icon={<HiVideoCamera size={26} className="text-red-500" />}
              text="Live"
            />
            <ActionItem
              icon={<IoMdPhotos size={26} className="text-green-500" />}
              text="Photo"
            />
            <ActionItem
              icon={
                <MdOutlineSlowMotionVideo
                  size={26}
                  className="text-purple-500"
                />
              }
              text="Reel"
            />
            <ActionItem
              icon={<FaFaceSmile size={26} className="text-yellow-500" />}
              text="Feeling"
            />
          </div>
        </CardFooter>
      </Card>

      <CreatePostModal
        callback={getAllPosts}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      />
    </>
  );
}

/* Reusable Action Button */
function ActionItem({ icon, text }) {
  return (
    <button
      type="button"
      className="flex items-center justify-center gap-2 
                 py-2 rounded-lg hover:bg-gray-100 
                 dark:hover:bg-gray-700 transition"
    >
      {icon}
      <span className="text-sm font-medium dark:text-white">{text}</span>
    </button>
  );
}
