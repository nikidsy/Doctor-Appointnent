import { Container, ScheduleBottom, ScheduleBottomContainer, ScheduleBottomIcon, ScheduleBottomTitle, ScheduleTop, ScheduleTopAvatar, ScheduleTopContent, ScheduleTopDescription, ScheduleTopIcon, ScheduleTopLabel, ScheduleTopTitle } from "./style"

export const ScheduleCard = () => {
    return (
        <Container>
           <ScheduleTop>
            <ScheduleTopContent>
                <ScheduleTopAvatar source={require("../../assets/image/Avatar.png")}/>
                <ScheduleTopTitle>
                    <ScheduleTopLabel>Dr. Irman Syahir</ScheduleTopLabel>
                    <ScheduleTopDescription>General Doctor</ScheduleTopDescription>
                </ScheduleTopTitle>
            </ScheduleTopContent>
            <ScheduleTopIcon source={require=("../../assets/image")}/>
           </ScheduleTop>
           <ScheduleBottom>
            <ScheduleBottomContainer>
                <ScheduleBottomIcon source={require=("../../assets/image/calendar-2.png")}/>
                <ScheduleBottomTitle>Sunday, 12 June</ScheduleBottomTitle>
            </ScheduleBottomContainer>
            <ScheduleBottomContainer>
                <ScheduleBottomIcon source={require=("../../assets/image/clock.png")}/>
                <ScheduleBottomTitle>11:00 - 12:00 AM</ScheduleBottomTitle>
            </ScheduleBottomContainer>
           </ScheduleBottom>
        </Container>
    )
}