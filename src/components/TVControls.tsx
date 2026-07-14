import { channelNumbers } from '../data/portfolio'
import type { Channel } from '../types/portfolio'

interface TVControlsProps {
  activeChannel: Channel
  isOn: boolean
  onPowerToggle: () => void
  onTune: (channel: Channel) => void
}

export function TVControls({ activeChannel, isOn, onPowerToggle, onTune }: TVControlsProps) {
  const channels = Object.keys(channelNumbers) as Channel[]

  return <div className="console">
    <div className="controls">
      <div className="power-wrap">
        <button
          className={`power${isOn ? ' on' : ''}`}
          onClick={onPowerToggle}
          aria-label={`Turn television ${isOn ? 'off' : 'on'}`}
        ><span /></button>
        <small>POWER</small>
      </div>
      <nav aria-label="Portfolio channels">
        {channels.map(channel => <button
          key={channel}
          className={`channel${activeChannel === channel ? ' active' : ''}`}
          onClick={() => onTune(channel)}
        >
          <b>{channelNumbers[channel]}</b>
          <span>{channel.toUpperCase()}</span>
        </button>)}
      </nav>
    </div>
    <div className="brand">MYPORTFOLIO</div>
    <div className="speaker" aria-hidden="true" />
  </div>
}
