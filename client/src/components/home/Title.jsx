import React from "react";
import PropTypes from "prop-types";

const Title = ({
  title,
  description,
  containerClassName = "",
  titleClassName = "",
  descriptionClassName = "",
}) => {
  return (
    <div
      className={`text-center mt-4 sm:mt-6 text-slate-700 ${containerClassName}`}
    >
      <h1 className={`text-3xl sm:text-4xl font-medium ${titleClassName}`}>
        {title}
      </h1>
      <p
        className={`max-w-2xl mt-4 sm:mt-5 text-slate-500 ${descriptionClassName}`}
      >
        {description}
      </p>
    </div>
  );
};

Title.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  containerClassName: PropTypes.string,
  titleClassName: PropTypes.string,
  descriptionClassName: PropTypes.string,
};

export default Title;
