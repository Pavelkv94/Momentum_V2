import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import "./Momentum.scss";
import GreetingComponent from "./GreetingComponent/GreetingComponent";
import FocusComponent from "./FocusComponent/FocusComponent";
import WeatherComponent from "./WeatherComponent/WeatherComponent";
import { pickBackground } from "./backgrounds";
import Preloader from "./Preloader/Preloader";
import RefreshButton from "./RefreshButton/RefreshButton";
import RelaxComponent from "./RelaxComponent/RelaxComponent";

const TimeComponent = lazy(() => import("./TimeComponent/TimeComponent"));

const Momentum = () => {
  // eslint-disable-next-line no-unused-vars
  const [showAmPm, setShowAmPm] = useState(true);
  const [bgImage, setBgImage] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  const bgImageRef = useRef("");

  const setBgGreet = useCallback(() => {
    const next = pickBackground(new Date().getHours(), bgImageRef.current);
    const img = new Image();
    // switch the background only after the image is loaded
    img.onload = () => {
      bgImageRef.current = next;
      setBgImage(next);
    };
    img.src = next;
  }, []);

  useEffect(() => {
    setBgGreet();
  }, [setBgGreet]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="momentum" style={{ backgroundImage: `url(${bgImage})` }}>
      <WeatherComponent />
      {/* <button onClick={() => setShowAmPm(!showAmPm)}>Change time format</button> */}
      <RefreshButton onClick={() => setBgGreet()} />
      <div className="content">
        <GreetingComponent />
        <Suspense fallback={<div>Loading...</div>}>
          <TimeComponent showAmPm={showAmPm} />
        </Suspense>
        <FocusComponent />
        <RelaxComponent />
      </div>
      {!isLoaded && <Preloader />}
    </div>
  );
};

export default Momentum;
