import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { User, Lock } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import bgLogin from "../../../assets/bgLogin.jpg";
import doviesLogo from "../../../assets/doviesLogo.png";
import { ROUTES } from "@/utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { handlelogin } from "@/redux/slices/authSlice";
import { handleAdminLogin } from "@/services/APIClient";
import { SETTINGS, STATUS_CODES } from "@/utils/statusCodes";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [formError, setFormError] = React.useState("");
  const [formErrorFlag, setFormErrorFlag] = React.useState(false);
  const [shadowVisible, setShadowVisible] = React.useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userDetails = useSelector((state) => state.auth);
  console.log(userDetails, "userDetails");

  //For managing button shadow
  React.useEffect(() => {
    const handleClick = (e) => {
      if (
        !e.target.closest("button") &&
        !e.target.closest("input") &&
        !e.target.closest(".card")
      ) {
        setShadowVisible(true);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  //Button submit click
  const onSubmit = async (data) => {
    const { username, password } = data;
    const formData = new FormData();
    formData.append("username", username);
    formData.append("password", password);
    if (!username || !password || username.length < 4 || password.length < 6) {
      setFormError(
        "You have entered wrong username or password. Please try again..!"
      );
      setFormErrorFlag(true);
      reset();
      document.activeElement.blur();
      setTimeout(() => {
        // setFormError("");
        setFormErrorFlag(false);
      }, 4000);

      return;
    }
    setFormError("");

    try {
      const response = await handleAdminLogin(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        dispatch(handlelogin(response.data));
        navigate(ROUTES.DASHBOARD);
      } else {
        setFormError(
          "You have entered wrong username or password. Please try again..!"
        );
        setFormErrorFlag(true);
        reset();
        document.activeElement.blur();
        setTimeout(() => {
          // setFormError("");
          setFormErrorFlag(false);
        }, 4000);
      }
    } catch (error) {}
  };

  return (
    <div
      className="h-screen w-screen bg-cover bg-center flex items-center justify-center md:justify-end px-4 md:pr-4 lg:pr-4 "
      style={{ backgroundImage: `url(${bgLogin})` }}
    >
      <div className="w-full sm:w-2/3 md:w-1/3">
        <Card
          className="w-full py-8 px-4  rounded-md shadow-2xl bg-white transition-all duration-700 ease-in-out transform hover:scale-[1.01]"
          style={{ transitionDuration: "3s" }}
        >
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              <img src={doviesLogo} alt="" className="h-40 w-40" />
            </div>
            <div className="text-[#6B6F80] text-3xl text-center font-normal leading-[1.45rem]">
              Admin Login
            </div>
            <div>
              dovies Doviesss
              <br /> dovies@123 doviess@1234
            </div>
            <div
              className={`overflow-hidden text-sm text-center text-[#fa626b] font-medium rounded-md  transform transition-[transform,max-height,padding] duration-700 
    ${formErrorFlag ? "max-h-24 py-2" : "  max-h-0 py-0"}`}
              style={{
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                transformOrigin: "top",
              }}
            >
              {formError}
            </div>
            <div className="h-0.5"></div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 ">
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  size={16}
                />
                <Input
                  {...register("username")}
                  onClick={() => setShadowVisible(true)}
                  id="username"
                  type="text"
                  placeholder="Your Username"
                  className="pl-10 py-5 text-base border-[#cacfe7] rounded-3xl 
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none"
                />
                {errors.username && (
                  <p className="text-[#fa626b] text-sm mt-1">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  size={14}
                />
                <Input
                  {...register("password")}
                  onClick={() => setShadowVisible(true)}
                  id="password"
                  type="password"
                  placeholder="Enter Password"
                  className="pl-10 py-5 text-base border-[#cacfe7] border rounded-3xl 
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] focus:border-[#6967CE]"
                />
                {errors.password && (
                  <p className="text-[#fa626b] text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="text-right text-sm text-[#6967CE] hover:text-[#4340c2] cursor-pointer">
                Forgot Password?
              </div>
              <Button
                type="submit"
                onClick={() => setShadowVisible(false)}
                className={`w-full py-4 bg-gradient-to-r from-[#9f78ff] to-[#32cafe]
                  text-white text-sm font-semibold rounded-full 
                    ${shadowVisible ? "shadow-[0_0_12px_#9f78ff]" : ""}
                  hover:from-[#32cafe] hover:to-[#9f78ff]
                  transition focus:shadow-none`}
              >
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
