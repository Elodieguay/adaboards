import notFound from "@/assets/icons/notFound.svg";

const NotFound = () => {
  return (
    <div>
      <img
        src={notFound}
        alt="404 Not Found"
        className="mx-auto my-8 h-64 w-64 "
      />
      <h1 className="text-center text-4xl font-bold text-light">
        404 - Page Not Found
      </h1>
      <p className="text-center text-xl text-white/70 mt-4">
        Oops! The page you're looking for doesn't exist.
      </p>
    </div>
  );
};

export default NotFound;
