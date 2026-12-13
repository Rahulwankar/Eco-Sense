import * as LottiePackage from "lottie-react";
import loadingAnimation from "../../assets/animation/Loading.json";

const Lottie = LottiePackage.default.default;

const Loading = ({ loading }) => {
  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-64 h-64 md:w-80 md:h-80">
        <Lottie
          animationData={loadingAnimation}
          loop={true}
          autoplay={true}
        />
      </div>
    </div>
  );
};

export default Loading;