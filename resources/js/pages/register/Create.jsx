import React from 'react';
import { useForm } from '@inertiajs/react';
import PageHeader from '../../components/global/PageHeader';
import FormWrapper from '../../components/form/FormWrapper';
import FormInput from '../../components/form/FormInput';
import FormSubmitButton from '../../components/form/FormSubmitButton';

function Create() {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const handleSubmit = e => {
    e.preventDefault();

    post('/register', {
      onError: () => reset('password', 'password_confirmation'),
      onSuccess: () => reset('name', 'email', 'password', 'password_confirmation'),
    });
  };

  return (
    <div className='register-page mt-10'>

      {/* Page header */}
      <PageHeader label='Register' headerCss='mb-5 text-center text-4xl font-semibold' />

      {/* Create account form */}
      <FormWrapper
        onSubmit={handleSubmit}
        formCss={'mx-auto lg:w-1/2'}
      >
        {/* name */}
        <FormInput
          name='name'
          label='Enter name *'
          minlength={2}
          maxlength={48}
          placeholder='max 48 characters'
          required={true}
          value={data.name}
          onMutate={(e) => setData('name', e.target.value)}
          disabled={processing}
          divCss='mb-3'
          error={errors.name}
        />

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

        {/* confirm password */}
        <FormInput
          name='password_confirmation'
          type='password'
          label='Confirm password *'
          maxlength={6}
          placeholder='min 6 characters'
          required={true}
          value={data.password_confirmation}
          onMutate={(e) => setData('password_confirmation', e.target.value)}
          disabled={processing}
          divCss='mb-3'
          error={errors.password_confirmation}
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