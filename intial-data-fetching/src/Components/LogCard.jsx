function LogCard({ log }) {

  return (

    <div
      className="
      bg-white
      rounded-2xl
      p-6
      shadow-md
      border
      transition-all
      duration-300
      hover:-translate-y-2
      hover:shadow-xl
      cursor-pointer
      "
    >

      <div className="flex justify-between items-center">

        <h2 className="font-bold text-lg">
          {log.message}
        </h2>


        <span
          className={`
          px-3 py-1 rounded-full text-sm

          ${
            log.type === "success"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
          }
          `}
        >
          {log.type}

        </span>


      </div>


      <p className="mt-4 text-gray-600">
        Source: {log.source}
      </p>


      <p className="text-sm text-gray-400 mt-2">
        {log.timestamp}
      </p>


    </div>

  );
}


export default LogCard;