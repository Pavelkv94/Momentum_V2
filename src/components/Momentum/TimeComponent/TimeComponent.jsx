import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { formatDate, formatTime } from "../../../utils/time";
import "./TimeComponent.scss";

const TimeComponent = ({ showAmPm }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="time-wrapper">
      <time dateTime={now.toISOString()}>{formatTime(now, showAmPm)}</time>
      <h1 id="date">{formatDate(now)}</h1>
    </div>
  );
};

export default TimeComponent;

TimeComponent.propTypes = {
  showAmPm: PropTypes.bool,
};
