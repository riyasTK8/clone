import React from 'react';
import one from '../assets/Images/1.png';
import two from '../assets/Images/2.png';
import three from '../assets/Images/3.png';
import four from '../assets/Images/4.png';
import five from '../assets/Images/5.png';
import six from '../assets/Images/6.png';
import seven from '../assets/Images/7.png';
import eight from '../assets/Images/8.png';
import nine from '../assets/Images/9.png';
import ten from '../assets/Images/10.png';
import t11 from '../assets/Images/11.png';
import channel from '../assets/Icons/channel.png';

const Videos = () => {
    let videos = [
        {
            title: "Hero Isl match highlites",
            channel: "youtube",
            views: "10k",
            date: "1 month",
            channelIcon: channel,
            thumbnail: one
        },
        {
            title: "Uefa champions league",
            channel: "Futurebeets",
            views: "20k",
            date: "5 Days",
            channelIcon: channel,
            thumbnail: two
        },
        {
            title: "Russian Worldcup 2016",
            channel: "youtube",
            views: "15k",
            date: "2 weeks",
            channelIcon: channel,
            thumbnail: three
        },
        {
            title: "Barca vs Real El classico 2015",
            channel: "youtube",
            views: "25k",
            date: "3 weeks",
            channelIcon: channel,
            thumbnail: four
        },
        {
            title: "Tech Travel Eat",
            channel: "youtube",
            views: "18k",
            date: "10 days",
            channelIcon: channel,
            thumbnail: five
        },
        {
            title: "javascript and react",
            channel: "youtube",
            views: "12k",
            date: "1 week",
            channelIcon: channel,
            thumbnail: six
        },
        {
            title: "Boom Boom",
            channel: "youtube",
            views: "22k",
            date: "15 days",
            channelIcon: channel,
            thumbnail: seven
        },
        {
            title: "Html Techniques",
            channel: "youtube",
            views: "17k",
            date: "8 days",
            channelIcon: channel,
            thumbnail: eight
        },
        {
            title: "youtube Optimization",
            channel: "youtube",
            views: "14k",
            date: "12 days",
            channelIcon: channel,
            thumbnail: nine
        },
        {
            title: "Travel vlogue",
            channel: "youtube",
            views: "19k",
            date: "20 days",
            channelIcon: channel,
            thumbnail: ten
        },
        {
            title: "Dummy Video Tutorial", 
            views: "5k",
            date: "3 days",
            channelIcon: channel,
            thumbnail: t11
        }
    ];

    let tagsArr = [
        {
            tags: "All"
        },
        {
            tags: "React"
        },
        {
            tags: "Node js"
        },
        {
            tags: "Next JS"
        },
        {
            tags: "Javascript"
        },
        {
            tags: "HTML"
        },
        {
            tags: "CSS"
        },
    ]

    return (
        <div className='w-[93%] h-[100%] ml-[120px]'>
            <div className='w-[100%] h-[6vh] flex gap-3 '>
                {
                    tagsArr.map((obj) => {
                        return (
                            <div className='px-[10px] py-[5px] text-center font-medium rounded-lg bg-neutral-700 text-amber-50'>
                                <p>{obj.tags}</p>
                            </div>
                        )
                    })
                }
            </div>
            <div className='w-[100%] h-auto flex gap-10 flex-wrap mt-5 '>
                {
                    videos.map((obj) => {
                        return (
                            <div className='w-[370px] h-[300px] '>
                                <img className='w-[370px] h-[220px] rounded-lg' src={obj.thumbnail} alt="png1" />
                                <div className='flex gap-2 mt-[2px]'>
                                    <div className=''>
                                        <img className='h-[40px] w-[40px] rounded-full' src={obj.channelIcon} alt="" />
                                    </div>
                                    <div className='text-white'>
                                        <h1 className='font-semibold'>{obj.title}</h1>
                                        <p className='text-[0.9rem] text-gray-700'>{obj.channel}</p>
                                        <div className='flex gap-1 text-gray-500 text-[0.9rem]'>
                                            <p>{obj.views}</p>
                                            <p>.</p>
                                            <p>{obj.date}</p>
                                        </div>
                                    </div>
                                </div>
           </div>
                     )
             })
        }
</div>
</div>
);
}

export default Videos;
