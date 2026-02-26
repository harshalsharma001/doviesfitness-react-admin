import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";

const ImageWithSkeleton = ({ src, alt, className, ...rest }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative">
      {!isLoaded && (
        // <Skeleton
        //   className={`${className} absolute top-0 left-0 rounded-tr-[15px]`}
        // />
        <div className="flex justify-center items-center">
          <Skeleton className="h-25 w-25 rounded-full text-center" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`${className} ${!isLoaded ? "invisible" : "block"}`}
        {...rest}
      />
    </div>
  );
};

export default ImageWithSkeleton;
