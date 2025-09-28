import React from 'react'
import { Link } from '@inertiajs/react';
import NoDataMessage from '../../components/global/NoDataMessage';

function Index({ userTasks }) {
    console.log(userTasks);    

    return (
        <div className='user-tasks-page mt-10'>
            <section className='flex items-center justify-between mb-5'>
                <div>
                    filter
                </div>

                <Link
                    href={'/tasks/create'}
                    className="btn font-bold text-white border px-4 py-2 rounded-md bg-amber-400 hover:bg-amber-500 transition cursor-pointer"
                >
                    +
                </Link>
            </section>

            <section className='user-tasks-list'>
                {userTasks.length == 0 ? (
                    <NoDataMessage message='You have no tasks' />
                ) : (
                    <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
                        {userTasks.data.map(task => {
                            return <div key={task.id} className='border'>
                                {task.title}
                            </div>
                        })}
                    </section>
                )}
            </section>
        </div>
    )
}

export default Index