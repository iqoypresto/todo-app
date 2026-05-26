import {useForm, type SubmitHandler} from "react-hook-form"

type InputCreateProduct = {
    name: string;
    price: number;
    stocks: number;
    imageUrl: string;
}

export default function FormValidationPage() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<InputCreateProduct>()

    const onSubmit: SubmitHandler<InputCreateProduct> = data => console.log(data)

  return (
    <>
      <div className="flex justify-center h-screen items-center">
        <div className="p-5">
          <h1 className="font-bold text-xl">Form Validation Page</h1>
          <form className="w-lg" onSubmit={handleSubmit(onSubmit)}>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-black">Product name:</legend>
              <input
                type="text"
                {...register('name')}
                className="input w-full border border-gray-300 bg-white"
                placeholder="Type here"
              />
              <p className="label">Error</p>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-black">Product price:</legend>
              <input
                type="number"
                {...register('price')}
                className="input w-full border border-gray-300 bg-white"
                placeholder="Type here"
              />
              <p className="label">Error</p>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-black">Product stocks:</legend>
              <input
                type="text"
                {...register('stocks')}
                className="input w-full border border-gray-300 bg-white"
                placeholder="Type here"
              />
              <p className="label">Error</p>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-black">Product url:</legend>
              <input
                type="text"
                {...register('imageUrl')}
                className="input w-full border border-gray-300 bg-white"
                placeholder="Type here"
              />
              <p className="label">Error</p>
              <button type="submit" className="btn btn-success text-white">Create Product</button>
            </fieldset>
          </form>
        </div>
      </div>
    </>
  );
}
