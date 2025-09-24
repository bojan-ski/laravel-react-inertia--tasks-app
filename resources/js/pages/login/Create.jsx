import React from 'react';
import { useForm } from '@inertiajs/react';
import PageHeader from '../../components/global/PageHeader';
import FormWrapper from '../../components/form/FormWrapper';
import FormInput from '../../components/form/FormInput';
import FormSubmitButton from '../../components/form/FormSubmitButton';

function Create() {
  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    password: '',
  });

  const handleSubmit = e => {
    e.preventDefault();

    post('/login', {
      onError: () => reset('password'),
      onSuccess: () => reset('email', 'password'),
    });
  };

  return (
    <div className='login-page mt-10'>

      {/* Page header */}
      <PageHeader label='Login' headerCss='mb-5 text-center text-4xl font-semibold' />

      {/* Create account form */}
      <FormWrapper
        onSubmit={handleSubmit}
        formCss={'mx-auto lg:w-1/2'}
      >
        {/* email */}
        <FormInput
          name='email'
          type='email'
          label='Enter email *'
          minlength={2}
          maxlength={48}
          placeholder='max 48 characters'
          required={true}
          value={data.email}
          onMutate={(e) => setData('email', e.target.value)}
          disabled={processing}
          divCss='mb-3'
          error={errors.email}
        />

        {/* password */}
        <FormInput
          name='password'
          type='password'
          label='Enter password *'
          maxlength={6}
          placeholder='min 6 characters'
          required={true}
          value={data.password}
          onMutate={(e) => setData('password', e.target.value)}
          disabled={processing}
          divCss='mb-3'
          error={errors.password}
        />

        {/* submit */}
        <FormSubmitButton
          btnCss='border rounded-sm py-2 px-5 text-white bg-yellow-500 hover:bg-yellow-600 transition cursor-pointer font-semibold'
          btnLabel='Register'
        />
      </FormWrapper>

    </div>
  )
}

export default Create