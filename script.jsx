const { StrictMode, Component } = React;

class VolumeSlider extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div className="volume-input">
        <label htmlFor="volume-input">Volume</label>
        <input
          type="range"
          value={this.props.volume}
          min={0}
          max={100}
          onChange={this.props.onVolumeChange}
        />
      </div>
    );
  }
}

class Switch extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div className="control-switch">
        <label htmlFor={this.props.input}>{this.props.children} </label>
        <input
          type="checkbox"
          id={this.props.input}
          checked={this.props.isChecked}
          onChange={this.props.onSwitchToggle}
        />
      </div>
    );
  }
}

class DrumPad extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { key, name, audioFileName, bank } = this.props.drumProps;
    const drumPadId = name.replace(/\s/g, "-");
    const audioSrc =
      bank === "Heater Kit"
        ? `https://cdn.freecodecamp.org/testable-projects-fcc/audio/${audioFileName}.mp3`
        : `https://s3.amazonaws.com/freecodecamp/drums/${audioFileName}.mp3`;

    return (
      <button
        className="drum-pad"
        id={drumPadId}
        onClick={this.props.onDrumPadClick}
        data-drum-name={name}
        tabIndex={-1}
      >
        {key}
        <audio className="clip" id={key} src={audioSrc}></audio>
      </button>
    );
  }
}

class Display extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return <div id="display">{this.props.children}</div>;
  }
}

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      displayText: "",
      isPowerOn: true,
      isHeaterKit: true,
      volume: 30,
    };
    this.playAudio = this.playAudio.bind(this);
    this.togglePower = this.togglePower.bind(this);
    this.toggleBank = this.toggleBank.bind(this);
    this.changeVolume = this.changeVolume.bind(this);
    this.drums = [
      {
        key: "Q",
        name: "Heater 1",
        audioFileName: "Heater-1",
        bank: "Heater Kit",
      },
      {
        key: "W",
        name: "Heater 2",
        audioFileName: "Heater-2",
        bank: "Heater Kit",
      },
      {
        key: "E",
        name: "Heater 3",
        audioFileName: "Heater-3",
        bank: "Heater Kit",
      },
      {
        key: "A",
        name: "Heater 4",
        audioFileName: "Heater-4_1",
        bank: "Heater Kit",
      },
      {
        key: "S",
        name: "Clap",
        audioFileName: "Heater-6",
        bank: "Heater Kit",
      },
      {
        key: "D",
        name: "Open HH",
        audioFileName: "Dsc_Oh",
        bank: "Heater Kit",
      },
      {
        key: "Z",
        name: "Kick n' Hat",
        audioFileName: "Kick_n_Hat",
        bank: "Heater Kit",
      },
      {
        key: "X",
        name: "Kick",
        audioFileName: "RP4_KICK_1",
        bank: "Heater Kit",
      },
      {
        key: "C",
        name: "Closed HH",
        audioFileName: "Cev_H2",
        bank: "Heater Kit",
      },
      {
        key: "Q",
        name: "Chord 1",
        audioFileName: "Chord_1",
        bank: "Smooth Piano Kit",
      },
      {
        key: "W",
        name: "Chord 2",
        audioFileName: "Chord_2",
        bank: "Smooth Piano Kit",
      },
      {
        key: "E",
        name: "Chord 3",
        audioFileName: "Chord_3",
        bank: "Smooth Piano Kit",
      },
      {
        key: "A",
        name: "Shaker",
        audioFileName: "Give_us_a_light",
        bank: "Smooth Piano Kit",
      },
      {
        key: "S",
        name: "Open HH",
        audioFileName: "Dry_Ohh",
        bank: "Smooth Piano Kit",
      },
      {
        key: "D",
        name: "Closed HH",
        audioFileName: "Bld_H1",
        bank: "Smooth Piano Kit",
      },
      {
        key: "Z",
        name: "Punchy Kick",
        audioFileName: "punchy_kick_1",
        bank: "Smooth Piano Kit",
      },
      {
        key: "X",
        name: "Side Stick",
        audioFileName: "side_stick_1",
        bank: "Smooth Piano Kit",
      },
      {
        key: "C",
        name: "Snare",
        audioFileName: "Brk_Snr",
        bank: "Smooth Piano Kit",
      },
    ];
    this.timerId = null;
  }

  togglePower() {
    this.setState((state) => {
      return {
        ...state,
        isPowerOn: !state.isPowerOn,
        displayText: "",
      };
    });
  }

  toggleBank() {
    if (!this.state.isPowerOn) return;

    this.setState((state) => {
      return {
        ...state,
        isHeaterKit: !state.isHeaterKit,
        displayText: !state.isHeaterKit ? "Heater Kit" : "Smooth Piano Kit",
        /* state is previous state hence opposite
        (state.isHetaerKit is still true then next
        state.heaterKit will be false
        so "Smooth Piano Kit") */
      };
    });
  }

  changeVolume(e) {
    if (!this.state.isPowerOn) return;

    this.setState((state) => {
      return {
        ...state,
        volume: e.target.value,
        displayText: `Volume: ${e.target.value}`,
      };
    });

    if (this.timerId) clearTimeout(this.timerId);

    this.timerId = setTimeout(
      () =>
        this.setState((state) => {
          return {
            ...state,
            displayText: "",
          };
        }),
      1000,
    );
  }

  updateAudioElVolume() {
    const audioEls = document.querySelectorAll("audio");

    audioEls.forEach((audio) => (audio.volume = this.state.volume / 100));
  }

  mapKeyToDrumPad(e) {
    const keyPressed = e.key.toUpperCase();
    const audioEl = document.querySelector(`#${keyPressed}`);

    if (!audioEl) return;

    audioEl.parentElement.click();
  }

  playAudio(e) {
    //simulate sclick style
    e.target.classList.add("active");
    setTimeout(() => {
      e.target.classList.remove("active");
    }, 100);

    if (!this.state.isPowerOn) return;

    const audioEl = e.target.querySelector("audio");

    this.setState((state) => {
      return {
        ...state,
        displayText: e.target.dataset.drumName,
      };
    });

    audioEl.pause();
    audioEl.currentTime = 0;
    audioEl.play();
  }

  componentDidMount() {
    this.updateAudioElVolume();
    document.addEventListener("keydown", this.mapKeyToDrumPad);
  }

  componentDidUpdate() {
    this.updateAudioElVolume();
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.mapKeyToDrumPad);
  }

  render() {
    const drumPads = this.drums
      .filter((drum) =>
        this.state.isHeaterKit
          ? drum.bank === "Heater Kit"
          : drum.bank === "Smooth Piano Kit",
      )
      .map((drum) => {
        return (
          <DrumPad
            key={drum.key}
            drumProps={drum}
            onDrumPadClick={(e) => this.playAudio(e)}
          />
        );
      });

    return (
      <div id="drum-machine">
        <div className={`pad-bank ${!this.state.isPowerOn && "inactive"}`}>
          {drumPads}
        </div>
        <div className="controls">
          <Switch
            input="power-input"
            isChecked={this.state.isPowerOn}
            onSwitchToggle={this.togglePower}
          >
            Power
          </Switch>
          <Display>{this.state.displayText}</Display>
          <VolumeSlider
            volume={this.state.volume}
            onVolumeChange={(e) => this.changeVolume(e)}
          />
          <Switch
            input="bank-input"
            isChecked={!this.state.isHeaterKit}
            onSwitchToggle={this.toggleBank}
          >
            Bank
          </Switch>
        </div>
      </div>
    );
  }
}

ReactDOM.render(
  <StrictMode>
    <App />
  </StrictMode>,
  document.getElementById("root"),
);
