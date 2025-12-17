import { useMeQuery } from '../../queries/usersQueries';
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

function OAuth2() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const accessToken = searchParams.get("accessToken"); // get 요청에 사용된 params를 가져옴

  if (!!accessToken) {
    localStorage.setItem("AccessToken", accessToken);
  }
  const meQuery = useMeQuery();

  useEffect(() => {
    const { isLoading, data } = meQuery;
    if (!isLoading) {
      if (data.status !== 200) {
        alert("인증이 필요합니다.");
        navigate("/auth/login");
      } else {
        alert("로그인 성공");
        navigate("/")
      }
    }
  }, [meQuery.data])
  return <></>
}

export default OAuth2;