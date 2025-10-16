/**
 * Maps frontend project form object to backend-compatible project object
 * @param {Object} formData - object from form {name, key, description, deadline, status?}
 * @returns {Object} - object ready to send to backend
 */
export const mapProjectToBackend = (formData) => {
  return {
    projectName: formData.name,
    projectKey: formData.key,
    description: formData.description,
    deadline: formData.deadline,
    status: formData.status || "NOT_STARTED" // default if not provided
  };
};
