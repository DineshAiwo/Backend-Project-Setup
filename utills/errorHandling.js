const getDbError = (error) => {
    const path = {
      diseases_name_organization_id_uk: 'Name is',
    };
  
    if (error?.errors?.length > 0) {
      let errorFields = {};
      error?.errors?.forEach(({ path: field, message, type }) => {
        errorFields[field] = message;
      });
      return {
        errorFields,
        message:
          error?.errors?.[0]?.type === 'unique violation'
            ? `${
                path[error?.errors?.[0]?.path]
                  ? path[error?.errors?.[0]?.path]
                  : ''
              } already exists`
            : error?.errors?.[0]?.message
            ? error?.errors?.[0]?.message
            : 'Having validation error!',
      };
    } else {
      return { message: error?.parent?.sqlMessage, errorFields: {} };
    }
  };
  
  module.exports = { getDbError };
  