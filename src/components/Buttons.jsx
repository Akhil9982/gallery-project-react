const Buttons = (props) => {
  return (
    <div className="flex justify-center gap-6 items-center p-4">
      <button
        style={{ opacity: props.index == 1 ? 0.6 : 1 }}
        onClick={() => {
          if (props.index > 1) {
            props.setIndex(props.index - 1);
            props.setUserData([]);
          }
        }}
        className="bg-blue-400 text-black text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold"
      >
        Prev
      </button>
      <h4>Page {props.index}</h4>
      <button
        onClick={() => {
          props.setIndex(props.index + 1);
          props.setUserData([]);
        }}
        className="bg-blue-400 text-black text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold"
      >
        Next
      </button>
    </div>
  );
};

export default Buttons;
