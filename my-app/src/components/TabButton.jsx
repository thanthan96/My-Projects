const TabButton = ({ type, children }) => (
  <>
    {children}
    <button className="bg-blue-500 px-2 py-1 font-semibold rounded-lg">
      {type}
    </button>
  </>
);

export default TabButton;
