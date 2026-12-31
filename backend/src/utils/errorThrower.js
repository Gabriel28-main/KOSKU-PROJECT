//Error Thrower is a utils that i design to help services to throw error without make a such of long code in every line of code
// simply: to prevent any unnecessary repition

const errorThrower = async (errorMessage, StatusCode) => {
  const error = new Error(errorMessage);
  error.statusCode = StatusCode;
  throw error;
};

export default errorThrower;
