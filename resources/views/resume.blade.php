@extends('layouts.app')

@section(section: 'title', content: 'Информация о сотруднике')

@section(section: 'content')
    <section class="resume">
        <div class="container">
            <div class="resume__wrapper">
                <h1 class="resume__title">Информация о сотруднике</h1>
                <h2 class="resume__title">{{ $name . ' ' . $surname }}</h2>
                <div class="resume__content">
                    <table class="resume-card" id="resume-table">
                        <tbody class="resume-card__tbody">
                            <tr class="resume-card__row">
                                <th class="resume-card__head-cell" scope="row" style="text-align: left;">Идентификатор</th>
                                <td class="resume-card__cell">{{ $id }}</td>
                            </tr>
                            <tr class="resume-card__row">
                                <th class="resume-card__head-cell" scope="row" style="text-align: left;">Имя</th>
                                <td class="resume-card__cell">{{ $name }}</td>
                            </tr>
                            <tr class="resume-card__row">
                                <th class="resume-card__head-cell" scope="row" style="text-align: left;">Фамилия</th>
                                <td class="resume-card__cell">{{ $surname }}</td>
                            </tr>
                            <tr class="resume-card__row">
                                <th class="resume-card__head-cell" scope="row" style="text-align: left;">Email</th>
                                <td class="resume-card__cell">{{ $email }}</td>
                            </tr>
                            <tr class="resume-card__row">
                                <th class="resume-card__head-cell" scope="row" style="text-align: left;">Дата регистрации (UTC)</th>
                                <td class="resume-card__cell">{{ $regDate }}</td>
                            </tr>
                            <tr class="resume-card__row">
                                <th class="resume-card__head-cell" scope="row" style="text-align: left;">Дата обновления (UTC)</th>
                                <td class="resume-card__cell">{{ $updDate }}</td>
                            </tr>
                        </tbody>
                    </table>
                    </div>
                </div>
            </div>
        </div>
    </section>
@endsection