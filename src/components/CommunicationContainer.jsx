const CommunicationContainer = () => {
  return (
    <>
      <div className="bg-amber-700 h-100 text-white p-5">
        <h1 className="text-5xl text-center ">Project Information – GD</h1>
        <h4 className="text-2xl">Project Title:</h4>
        <p>Group Travel Connect</p>

        <br />
        <div>
          <h1 className="text-2xl">Project Description:</h1>
          <p>
            Group Travel Connect is a web-based platform that helps individuals
            find and join group trips from different locations.{" "}
            <ul>
              {" "}
              It mainly focuses on bike travel and cycle travel, making travel
              affordable, safe, and social.
            </ul>
          </p>
        </div>

        <br />

        <div className="text-2xl">Objectives:</div>
        <li>To connect solo travelers into groups </li>

        <li>To reduce travel cost by group planning</li>

        <li>To improve safety during travel</li>

        <li>To create a community of travelers</li>
      </div>
    </>
  );
};
export default CommunicationContainer;
