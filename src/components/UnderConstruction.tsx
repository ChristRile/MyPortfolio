interface UnderConstructionProps {
  channel: string;
  title: string;
  message: string;
  progress: number;
  status: string;
}

export function UnderConstruction({
  channel,
  title,
  message,
  progress,
  status,
}: UnderConstructionProps) {
  return (
    <div className="screen-page construction-page">
      <div className="construction-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <p className="eyebrow">CH {channel} &middot; TRANSMISSION PENDING</p>
      <div className="construction-copy">
        <p className="construction-code">ERROR 20-WORK-IN-PROGRESS</p>
        <h2>{title}</h2>
        <p>{message}</p>
      </div>
      <div className="construction-progress">
        <div>
          <span style={{ width: `${progress}%` }} />
        </div>
        <small>
          {progress}% &middot; {status}
        </small>
      </div>
      <div className="construction-tape" aria-hidden="true">
        <span>PLEASE STAND BY</span>
        <span>GOOD THINGS LOADING</span>
        <span>PLEASE STAND BY</span>
      </div>
    </div>
  );
}
