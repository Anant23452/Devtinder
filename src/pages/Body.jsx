import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet, useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { addUser, removeUser } from '../utils/userSlice'
import axios, { setUnauthorizedHandler } from '../utils/api'
import { BASE_URL } from '../utils/constant'


function Body() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      dispatch(removeUser());
      navigate("/login", { replace: true });
    });
    return () => setUnauthorizedHandler(undefined);
  }, [dispatch, navigate]);

  useEffect(() => {
    if (user) return;
    const controller = new AbortController();
    axios.get(`${BASE_URL}/profile/view`, { signal: controller.signal })
      .then((response) => { if (!controller.signal.aborted) dispatch(addUser(response.data)); })
      .catch((error) => {
        if (!controller.signal.aborted && error.response?.status !== 401) {
          console.error("Unable to restore the session.");
        }
      });
    return () => controller.abort();
  }, [dispatch, user]);

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

export default Body
