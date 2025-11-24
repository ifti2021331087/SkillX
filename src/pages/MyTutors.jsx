import React, { useContext, useEffect, useState } from 'react';
import BookedTutorCard from '../components/BookedTutorCard';
import Navbar from '../components/Navbar';
import { AuthContext } from '../provider/AuthProvider';

const MyTutors = () => {
    const { user } = useContext(AuthContext);
    const [tutorList, setTutorList] = useState([]);
    useEffect(()=>{
         if (!user?.email) return;
        // fetch(`http://localhost:5001/myTutors`)
        fetch(`http://localhost:5001/myTutors?userEmail=${user.email}`)
            .then(res => res.json())
            .then(data => setTutorList(data));
    },[])
    return (
        <div>
            <Navbar></Navbar>
            <div className='max-w-3/5 mx-auto mt-5'>
                <div className='grid grid-cols-1 gap-2'>
                    {
                        tutorList.map(tutor => <BookedTutorCard
                            tutor={tutor}
                            tutorList={tutorList}
                            setTutorList={setTutorList}
                        ></BookedTutorCard>)
                    }
                </div>
            </div>
        </div>
    );
};

export default MyTutors;