import React, { useState } from "react";
import { NavLink } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import registerSchema from "./schemas/register-schemas";

const register = () => {
  const [isSubmit, setIsSubmit] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmit(true);

    console.log(data);

    try {
      const response = await http.post("/register", data);
      console.log(response.data);
    } catch (error) {
      console.error(error);

      const apiErrors = error.responsE?.data?.errors;

      if (apiErrors) {
        for (const field in apiErrors) {
          setError(field, {
            message: apiErrors[field],
          });
        }

   
      }
    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md bg-white">
        <div className="card-body">
          <h2 className="card-title">Welcome  </h2>
          <p>Silakan Lengkapi Form Dibawah Ini </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
            <label className="floating-label flex flex-col">
              <span>Full Name</span>
              <input
                type="text"
                placeholder="Masukkan Nama U"
                className="input input-md"
                {...register("name")}
              />
              {/* Tambahan pesan error validasi dari kode teman */}
              {errors.name && (
                <p className="text-red-700">{errors.name.message}</p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Email</span>
              <input
                type="text"
                placeholder="Masukkan Email"
                className="input input-md"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-700">{errors.email.message}</p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input
                type="password"
                placeholder="Masukkan Password"
                className="input input-md"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-700">{errors.password.message}</p>
              )}
            </label>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmit}
              >
                {isSubmit ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : (
                  "Buat Akun"
                )}
              </button>

              {/* Tambahan tombol Reset dari kode teman */}
              <button type="reset" className="btn btn-outline">
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default register;
