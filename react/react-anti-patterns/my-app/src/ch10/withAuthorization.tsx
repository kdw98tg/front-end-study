import React from "react";

export const checkAuthorization = () => {
  //권한 확인하는 로직
  return false;
};

const Login = () => {
  return <div>Login</div>;
};

//반환된 함수를 랜더링 할때, 권한이 있으면 인자로 받은 컴포넌트를, 그게 아니면 Login을 출력함
const withAuthorization = (Component: React.FC): React.FC => {
  return (props: any) => {
    const isAuthorized = checkAuthorization();
    return isAuthorized ? <Component {...props} /> : <Login />;
  };
};

export default withAuthorization;
