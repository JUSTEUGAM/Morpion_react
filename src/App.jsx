export default function App() {
  return (
    <>
      <h1 className="text-4xl font-bold text-center my-6 mt-2">Morpion</h1>
      <main className="max-w-7xl mx-auto mt-6">
        <div className="flex gap-6 justify-center text-5xl">
          <div>
            <button id="1">1</button>
          </div>
          <div>
            <button id="2">2</button>
          </div>
          <div>
            <button id="3">3</button>
          </div>
        </div>
        <div className="flex gap-6 justify-center text-5xl">
          <div>
            <button id="4">4</button>
          </div>
          <div>
            <button id="5">5</button>
          </div>
          <div>
            <button id="6">6</button>
          </div>
        </div>
        <div className="flex gap-6 justify-center text-5xl">
          <div>
            <button id="7">7</button>
          </div>
          <div>
            <button id="8">8</button>
          </div>
          <div>
            <button id="9">9</button>
          </div>
        </div>
      </main>
    </>
  );
}
