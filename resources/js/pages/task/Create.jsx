import React from 'react';
import { useForm } from '@inertiajs/react';
import PageHeader from '../../components/global/PageHeader';
import FormWrapper from '../../components/form/FormWrapper';
import FormInput from '../../components/form/FormInput';
import FormSubmitButton from '../../components/form/FormSubmitButton';
import FormTextarea from '../../components/form/FormTextarea';

function Create() {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        description: '',
        due_date: '',
    });

    const handleSubmit = e => {
        e.preventDefault();

        post('/tasks/store', {
            onSuccess: () => reset('title', 'description', 'due_date'),
        });
    };    

    return (
        <div className='create-task-page mt-10'>
            {/* Page header */}
            <PageHeader label='Add New Task' headerCss='mb-5 text-center text-4xl font-semibold' />

            {/* Create new task form */}
            <FormWrapper
                onSubmit={handleSubmit}
                formCss={'mx-auto lg:w-1/2'}
            >
                {/* title */}
                <FormInput
                    name='title'
                    label='Enter title *'
                    minlength={2}
                    maxlength={48}
                    placeholder='max 48 characters'
                    required={true}
                    value={data.title}
                    onMutate={(e) => setData('title', e.target.value)}
                    disabled={processing}
                    divCss='mb-3'
                    error={errors.title}
                />

                {/* description */}
                <FormTextarea
                    name='description' 
                    label='Enter job description *' 
                    minlength={20} 
                    maxlength={500}
                    rows={10}
                    // required={true}
                    value={data.description}
                    onMutate={(e) => setData('description', e.target.value)}
                    placeholder='max 500 characters' 
                    disabled={processing}
                    textareaCss='w-full' 
                    divCss='mb-3'
                    error={errors.description}
                />

                {/* due date */}
                <FormInput
                    name='due_date'
                    type='date'
                    label='Enter due date *'
                    required={true}
                    value={data.due_date}
                    onMutate={(e) => setData('due_date', e.target.value)}
                    disabled={processing}
                    divCss='mb-3'
                    error={errors.due_date}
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