import ScoreButtons from './components/ScoreButtons.jsx';

export default function App() {
  return (
    <>
      <h1 className="text-4xl font-bold text-center my-6 mt-2">Morpion</h1>
      <main className="max-w-7xl mx-auto mt-6">
        <div>
          <div className="flex justify-center text-5xl">
            <div className="border-2 border-solid">
              <button className="pr-3 pl-3" id="1">
                1
              </button>
            </div>
            <div className="border-2 border-solid">
              <button className="pr-3 pl-3" id="2">
                2
              </button>
            </div>
            <div className="border-2 border-solid">
              <button className="pr-3 pl-3" id="3">
                3
              </button>
            </div>
          </div>
          <div className="flex justify-center text-5xl">
            <div className="border-2 border-solid">
              <button className="pr-3 pl-3" id="4">
                4
              </button>
            </div>
            <div className="border-2 border-solid">
              <button className="pr-3 pl-3" id="5">
                5
              </button>
            </div>
            <div className="border-2 border-solid">
              <button className="pr-3 pl-3" id="6">
                6
              </button>
            </div>
          </div>
          <div className="flex justify-center text-5xl">
            <div className="border-2 border-solid">
              <button className="pr-3 pl-3" id="7">
                7
              </button>
            </div>
            <div className="border-2 border-solid">
              <button className="pr-3 pl-3" id="8">
                8
              </button>
            </div>
            <div className="border-2 border-solid">
              <button className="pr-3 pl-3" id="9">
                9
              </button>
            </div>
          </div>
        </div>
        <ScoreButtons />
      </main>
    </>
  );
}
